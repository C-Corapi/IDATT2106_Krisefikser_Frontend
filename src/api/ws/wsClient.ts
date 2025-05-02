import { Client } from '@stomp/stompjs';
import type { IMessage, StompSubscription } from '@stomp/stompjs';
import { getAllEvents, subscribeToEvents } from '@/api/apiMapEvent.ts'

type ClientOptions = {
  token?: string;
  onConnect?: () => void;
};

export function createBaseWsClient({ token, onConnect }: ClientOptions): Promise<Client> {
  const connectHeaders = token ? { Authorization: `Bearer ${token}` } : undefined;

  const client = new Client({
    brokerURL: 'ws://localhost:8080/ws',
    connectHeaders,
  });

  const connectedPromise = new Promise<Client>((resolve, reject) => {
    client.onConnect = () => {
      console.log('Connected to WebSocket');
      onConnect?.();
      resolve(client);
    };

    client.onStompError = (frame) => {
      console.error('Broker reported error:', frame.headers['message']);
      console.error('Details:', frame.body);
      reject(new Error('WebSocket STOMP error'));
    };

    client.onWebSocketError = (event) => {
      console.error('WebSocket connection error:', event);
      reject(new Error('WebSocket connection error'));
    };
  });

  client.activate();

  return connectedPromise;
}

export class WsClientSubscriptions {
  private client: Client;
  private subscriptions: Record<string, StompSubscription> = {};

  constructor(client: Client) {
    this.client = client;
  }

  subscribeToTopic(topic: string, handler: (msg: IMessage) => void, customHeaders: Record<string, string> = {}) {
    if (!this.client.connected) {
      console.warn('Client not connected');
      return;
    }
    if (this.subscriptions[topic]) return;
    const defaultHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      'Authorization': sessionStorage.getItem('jwt') ?? ''
    };
    const headers = { ...defaultHeaders, ...customHeaders };
    this.subscriptions[topic] = this.client.subscribe(topic, handler, headers);
    console.log('Subscribed to', topic);
  }

  unsubscribeFromTopic(topic: string) {
    if (this.subscriptions[topic]) {
      this.subscriptions[topic].unsubscribe();
      delete this.subscriptions[topic];
    }
  }

  unsubscribeAll() {
    Object.keys(this.subscriptions).forEach(topic => this.unsubscribeFromTopic(topic));
  }
}

export let wsClient: Client;
export let wsClientSubscriptions: WsClientSubscriptions;

export async function createWsClient(): Promise<Client> {
  if (wsClient) {
    await wsClient.deactivate()
  }

  wsClient = await createBaseWsClient({
    onConnect: () => {
      console.log('WebSocket client connected');
    },
  })
  wsClientSubscriptions = new WsClientSubscriptions(wsClient)
  subscribeToEvents();
  getAllEvents()
  return wsClient
}

export function publishMessage(destination: string, body: string, customHeaders: Record<string, string> = {}) {
  const client = wsClient
  if (!client || !client.connected) {
    console.warn('WebSocket client is not connected. Message not sent.')
    return
  }

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': sessionStorage.getItem('jwt') ?? ''
  }

  const headers = { ...defaultHeaders, ...customHeaders }

  try {
    client.publish({
      destination,
      body,
      headers,
    })
    console.log('Published message to', destination, 'with body:', body)
  } catch (error) {
    console.error('Error publishing message:', error)
  }
}

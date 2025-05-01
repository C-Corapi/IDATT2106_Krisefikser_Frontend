import { Client } from '@stomp/stompjs';
import { createBaseWsClient, WsClientSubscriptions } from '@/api/ws/wsClient.ts'

let wsAuthClient: Client | null = null;
export let wsAuthClientSubscriptions: WsClientSubscriptions;

export async function createWsAuthClient(token: string): Promise<Client> {
  if (wsAuthClient) {
    await wsAuthClient.deactivate();
  }

  wsAuthClient = await createBaseWsClient({
    token,
    onConnect: () => {
      console.log('Authenticated WebSocket connected');
    },
  });
  wsAuthClientSubscriptions = new WsClientSubscriptions(wsAuthClient);
  return wsAuthClient;
}

export function getWsClient(): Client | null {
  return wsAuthClient
}

export function publishMessage(destination: string, body: string, customHeaders: Record<string, string> = {}) {
  const client = getWsClient()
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

export async function deactivateWsClient(): Promise<void> {
  if (wsAuthClient) {
    await wsAuthClient.deactivate()
    wsAuthClient = null
  }
  wsAuthClientSubscriptions.unsubscribeAll()
}

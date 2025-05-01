import { createBaseWsClient } from '@/api/ws/wsClient.ts'
import type { Client } from '@stomp/stompjs'
import { WsClientSubscriptions } from '@/api/ws/wsClient.ts'
import { getAllEvents, subscribeToEvents } from '@/api/apiMapEvent.ts'

export let wsPublicClient: Client;
export let wsPublicClientSubscriptions: WsClientSubscriptions;

export async function createWsPublicClient(): Promise<Client> {
  if (wsPublicClient) {
    await wsPublicClient.deactivate()
  }

  wsPublicClient = await createBaseWsClient({
    onConnect: () => {
      console.log('Public WebSocket connected')
    },
  })
  wsPublicClientSubscriptions = new WsClientSubscriptions(wsPublicClient)
  subscribeToEvents();
  // getAllEvents()
  return wsPublicClient
}

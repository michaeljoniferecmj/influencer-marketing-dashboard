type SSEClient = {
  id: string;
  controller: ReadableStreamDefaultController;
};

const MAX_SSE_CONNECTIONS = 50;

class SSEManager {
  private clients: Map<string, SSEClient> = new Map();

  addClient(id: string, controller: ReadableStreamDefaultController): boolean {
    if (this.clients.size >= MAX_SSE_CONNECTIONS) {
      return false;
    }
    this.clients.set(id, { id, controller });
    return true;
  }

  removeClient(id: string) {
    this.clients.delete(id);
  }

  broadcast(event: string, data: unknown) {
    const message = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    const encoder = new TextEncoder();

    this.clients.forEach((client) => {
      try {
        client.controller.enqueue(encoder.encode(message));
      } catch {
        this.removeClient(client.id);
      }
    });
  }

  get clientCount() {
    return this.clients.size;
  }
}

export const sseManager = new SSEManager();

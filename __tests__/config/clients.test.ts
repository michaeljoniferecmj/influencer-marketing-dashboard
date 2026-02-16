import { getAllClients, getClient } from "@/config/clients";

describe("Clients Configuration", () => {
  const clients = getAllClients();

  it("should have at least one client defined", () => {
    expect(clients.length).toBeGreaterThan(0);
  });

  it("should have valid client structure", () => {
    clients.forEach((client) => {
      expect(client).toHaveProperty("name");
      expect(client).toHaveProperty("slug");
      expect(client).toHaveProperty("googleSheetId");
      expect(client).toHaveProperty("logo");

      expect(typeof client.name).toBe("string");
      expect(typeof client.slug).toBe("string");
      expect(typeof client.googleSheetId).toBe("string");
      expect(typeof client.logo).toBe("string");
    });
  });

  it("should have unique slugs", () => {
    const slugs = clients.map((c) => c.slug);
    const uniqueSlugs = new Set(slugs);
    expect(slugs.length).toBe(uniqueSlugs.size);
  });

  it("should be able to retrieve client by slug", () => {
    const firstClient = clients[0];
    const retrievedClient = getClient(firstClient.slug);
    expect(retrievedClient).toBeDefined();
    expect(retrievedClient?.slug).toBe(firstClient.slug);
  });

  it("should have valid metric cells configuration", () => {
    clients.forEach((client) => {
      expect(client).toHaveProperty("metricCells");
      expect(typeof client.metricCells).toBe("object");
    });
  });
});

// Mock implementation - no actual API calls
export const fetchServer = {
  GET: async () => ({ data: { email: "mock@example.com", id: "mock-id" } }),
  POST: async () => ({ data: { id: "mock-id" } }),
  PUT: async () => ({ data: { id: "mock-id" } }),
  DELETE: async () => ({ data: { id: "mock-id" } }),
};

// Mock implementations - no actual API calls
export const fetchClient = {
  GET: async () => ({ data: { email: "mock@example.com", id: "mock-id" } }),
  POST: async () => ({ data: { id: "mock-id" } }),
  PUT: async () => ({ data: { id: "mock-id" } }),
  DELETE: async () => ({ data: { id: "mock-id" } }),
};

// Mock react-query client
export const fetchQuery = {
  useQuery: () => ({
    data: null,
    isPending: false,
    isError: false,
  }),
  useMutation: () => ({
    mutate: async () => {},
    isPending: false,
    isSuccess: false,
  }),
};

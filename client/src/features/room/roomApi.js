import apiClient from
  "../../services/api/apiClient";

export const createRoom =
  async () => {

    const response =
      await apiClient.post(
        "/rooms/create"
      );

    return response.data;

  };
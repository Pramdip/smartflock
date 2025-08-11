import { LogInProps } from "@/types";
import axiosInstance from "@/utils/axios.utils";

export const login = async (bodyDto: LogInProps) => {
  const response = await axiosInstance.post("/auth/login", bodyDto);
  return response.data;
};

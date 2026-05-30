import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./client";
import type { ChatRespuesta, DashboardStats, Estado, Operacion, OperacionInput, TipoCredito } from "../types";

export const useOperaciones = () =>
  useQuery({
    queryKey: ["operaciones"],
    queryFn: async () => (await api.get<Operacion[]>("/api/operaciones")).data,
  });

export const useTiposCredito = () =>
  useQuery({
    queryKey: ["tipos-credito"],
    queryFn: async () => (await api.get<TipoCredito[]>("/api/catalogos/tipos-credito")).data,
    staleTime: 1000 * 60 * 10,
  });

export const useEstados = () =>
  useQuery({
    queryKey: ["estados"],
    queryFn: async () => (await api.get<Estado[]>("/api/catalogos/estados")).data,
    staleTime: 1000 * 60 * 10,
  });

export const useDashboard = () =>
  useQuery({
    queryKey: ["dashboard"],
    queryFn: async () => (await api.get<DashboardStats>("/api/dashboard/stats")).data,
  });

export const useCreateOperacion = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (dto: OperacionInput) => (await api.post<{ id: number }>("/api/operaciones", dto)).data,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["operaciones"] });
      qc.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};

export const useUpdateOperacion = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, dto }: { id: number; dto: OperacionInput }) => {
      await api.put(`/api/operaciones/${id}`, { ...dto, operacionID: id });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["operaciones"] });
      qc.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};

export const useDeleteOperacion = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/operaciones/${id}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["operaciones"] });
      qc.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};

export const useChatIA = () =>
  useMutation({
    mutationFn: async (pregunta: string) =>
      (await api.post<ChatRespuesta>("/api/ia/chat", { pregunta })).data,
  });

export const useAnalizarRiesgo = () =>
  useMutation({
    mutationFn: async (operacionId: number) =>
      (await api.post<{ analisis: string }>(`/api/ia/analizar-riesgo/${operacionId}`)).data,
  });

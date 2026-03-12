import { useQuery } from "@tanstack/react-query";
import type { Contact, Person, Project, Skill } from "../backend.d";
import { useActor } from "./useActor";

export function useGetPerson() {
  const { actor, isFetching } = useActor();
  return useQuery<Person>({
    queryKey: ["person"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getPerson();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSkills() {
  const { actor, isFetching } = useActor();
  return useQuery<Skill[]>({
    queryKey: ["skills"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSkills();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetContacts() {
  const { actor, isFetching } = useActor();
  return useQuery<Contact[]>({
    queryKey: ["contacts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getContacts();
    },
    enabled: !!actor && !isFetching,
  });
}

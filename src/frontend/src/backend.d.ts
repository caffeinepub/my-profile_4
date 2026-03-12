import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Project {
    url: string;
    title: string;
    description: string;
    techStack: Array<string>;
}
export interface Skill {
    name: string;
    level: string;
}
export interface Person {
    bio: string;
    title: string;
    name: string;
    avatarUrl: string;
    location: string;
}
export interface Contact {
    url: string;
    platform: string;
}
export interface backendInterface {
    getContacts(): Promise<Array<Contact>>;
    getPerson(): Promise<Person>;
    getProjects(): Promise<Array<Project>>;
    getSkills(): Promise<Array<Skill>>;
}

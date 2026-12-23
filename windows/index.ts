import {ComponentType} from "react";
import Profile from "@/windows/Profile";

type App = {
    id: string;
    title: string;
    Content: ComponentType;
};

export const apps: App[] = [
    { id: "profile", title: "Personal profile", Content: Profile},
    { id: "projects", title: "Projects", Content: Profile },
    { id: "music", title: "Music", Content: Profile },
]
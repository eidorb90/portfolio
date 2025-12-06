export interface StarType {
    id: number,
    size: number,
    x: number,
    y: number,
    opacity: number,
    animationDuration: number,
}

export interface ProjectType {
    id: number,
    image: string,
    title: string,
    description: string,
    tags: string[],
    demoUrl?: string,
    githubUrl?: string
}

export interface MeteorType {
    id: number,
    size: number,
    x: number,
    y: number,
    delay: any,
    animationDuration: number,
}

export interface NavItemType {
    name: string,
    href: string
}


export interface SkillType {
    name: string,
    level: number,
    category: string
}export interface SkillType {
    name: string,
    level: number,
    category: string
}
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';


export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function getDisorderLabel(disorder: string): string {
    const map: Record<string, string> = {
        alcohol: 'Alcohol',
        drugs: 'Drogas',
        meds: 'Medicamentos',
        behavioral: 'Conductual',
        eating: 'Alimenticio',
        mental: 'Salud Mental' // Keeping it just in case, but will filter out if requested
    };
    return map[disorder] || disorder;
}


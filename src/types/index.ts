export type SubscriptionTier = 'free' | 'pro' | 'elite';
export type ModelType = 'residential' | 'ambulatory' | 'detox';
export type DisorderType = 'alcohol' | 'drugs' | 'meds' | 'behavioral' | 'eating' | 'mental';

export interface CenterAttributes {
    center_id: string;
    accepts_men: boolean;
    accepts_women: boolean;
    accepts_non_binary: boolean;
    serves_minors: boolean;
    serves_adults: boolean;
    is_lgbtq_friendly: boolean;
    disorders_treated: DisorderType[];
    model_type: ModelType;
}

export interface Center {
    id: string;
    name: string;
    description: string;
    address: string;
    city: string;
    state: string;
    phone: string;
    whatsapp?: string;
    website_url?: string;
    video_url?: string;
    staff?: { name: string; role: string; photo: string }[];
    subscription_tier: SubscriptionTier;
    verification_status: boolean;
    images: string[];
    rating: number;
    attributes: CenterAttributes;
}

export interface Lead {
    id: string;
    center_id: string;
    patient_name: string;
    contact_phone: string;
    urgency_level: 'low' | 'medium' | 'high';
    created_at: string;
}

// New Interfaces for Phase 2
export interface Professional {
    id: string;
    name: string;
    specialty: string;
    price: number; // Numeric for filtering
    price_range: string; // Display text
    next_available_slot: string;
    image: string;
    rating: number;
    disorders_treated: DisorderType[];
}

export interface Post {
    id: string;
    author_avatar: string;
    author_name: string; // Anonymous (e.g., "Usuario123")
    title: string;
    content: string;
    category: string;
    likes: number;
    comments_count: number;
    created_at: string;
}

export interface EmergencyResource {
    id: string;
    name: string;
    type: 'AA' | 'NA' | 'Government' | 'Hospital';
    address: string;
    lat: number;
    lng: number;
    phone?: string;
}

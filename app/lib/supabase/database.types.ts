export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      birds: {
        Row: {
          artwork_url: string | null;
          common_name: string;
          created_at: string;
          description: string | null;
          diet: string | null;
          fun_fact: string | null;
          habitat: string | null;
          id: string;
          rarity: Database["public"]["Enums"]["bird_rarity"] | null;
          scientific_name: string;
          slug: string;
        };
        Insert: {
          artwork_url?: string | null;
          common_name: string;
          created_at?: string;
          description?: string | null;
          diet?: string | null;
          fun_fact?: string | null;
          habitat?: string | null;
          id?: string;
          rarity?: Database["public"]["Enums"]["bird_rarity"] | null;
          scientific_name: string;
          slug: string;
        };
        Update: {
          artwork_url?: string | null;
          common_name?: string;
          created_at?: string;
          description?: string | null;
          diet?: string | null;
          fun_fact?: string | null;
          habitat?: string | null;
          id?: string;
          rarity?: Database["public"]["Enums"]["bird_rarity"] | null;
          scientific_name?: string;
          slug?: string;
        };
        Relationships: [];
      };
      sighting_audio: {
        Row: {
          audio_url: string;
          created_at: string;
          duration_seconds: number | null;
          id: string;
          sighting_id: string;
          vocalization_type: string | null;
        };
        Insert: {
          audio_url: string;
          created_at?: string;
          duration_seconds?: number | null;
          id?: string;
          sighting_id: string;
          vocalization_type?: string | null;
        };
        Update: {
          audio_url?: string;
          created_at?: string;
          duration_seconds?: number | null;
          id?: string;
          sighting_id?: string;
          vocalization_type?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "sighting_audio_sighting_id_fkey";
            columns: ["sighting_id"];
            isOneToOne: false;
            referencedRelation: "sightings";
            referencedColumns: ["id"];
          },
        ];
      };
      sighting_photos: {
        Row: {
          alt_text: string | null;
          caption: string | null;
          created_at: string;
          id: string;
          image_url: string;
          is_external_source: boolean;
          sighting_id: string;
        };
        Insert: {
          alt_text?: string | null;
          caption?: string | null;
          created_at?: string;
          id?: string;
          image_url: string;
          is_external_source?: boolean;
          sighting_id: string;
        };
        Update: {
          alt_text?: string | null;
          caption?: string | null;
          created_at?: string;
          id?: string;
          image_url?: string;
          is_external_source?: boolean;
          sighting_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "sighting_photos_sighting_id_fkey";
            columns: ["sighting_id"];
            isOneToOne: false;
            referencedRelation: "sightings";
            referencedColumns: ["id"];
          },
        ];
      };
      sightings: {
        Row: {
          bird_id: string;
          city: string;
          country: string;
          created_at: string;
          date_spotted: string;
          id: string;
          latitude: number;
          location_description: string | null;
          longitude: number;
          notes: string | null;
          state: string;
        };
        Insert: {
          bird_id: string;
          city: string;
          country: string;
          created_at?: string;
          date_spotted: string;
          id?: string;
          latitude: number;
          location_description?: string | null;
          longitude: number;
          notes?: string | null;
          state: string;
        };
        Update: {
          bird_id?: string;
          city?: string;
          country?: string;
          created_at?: string;
          date_spotted?: string;
          id?: string;
          latitude?: number;
          location_description?: string | null;
          longitude?: number;
          notes?: string | null;
          state?: string;
        };
        Relationships: [
          {
            foreignKeyName: "sightings_bird_id_fkey";
            columns: ["bird_id"];
            isOneToOne: false;
            referencedRelation: "birds";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "sightings_bird_id_fkey";
            columns: ["bird_id"];
            isOneToOne: false;
            referencedRelation: "gallery_summary_view";
            referencedColumns: ["bird_id"];
          },
        ];
      };
    };
    Views: {
      gallery_summary_view: {
        Row: {
          artwork_url: string | null;
          bird_id: string | null;
          common_name: string | null;
          description: string | null;
          latest_sighting_at: string | null;
          scientific_name: string | null;
          sighting_count: number | null;
          slug: string | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      get_gallery_cards: {
        Args: {
          cursor_bird_id?: string;
          cursor_latest_sighting_at?: string;
          filter_city?: string;
          filter_country?: string;
          filter_state?: string;
          page_limit?: number;
          search_query?: string;
        };
        Returns: {
          artwork_url: string;
          bird_id: string;
          common_name: string;
          description: string;
          latest_sighting_at: string;
          scientific_name: string;
          sighting_count: number;
          slug: string;
        }[];
      };
    };
    Enums: {
      bird_rarity: "common" | "uncommon" | "rare" | "very_rare";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      bird_rarity: ["common", "uncommon", "rare", "very_rare"],
    },
  },
} as const;

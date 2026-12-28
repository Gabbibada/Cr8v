export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      ai_requests: {
        Row: {
          cost_usd_micros: number;
          created_at: string;
          error: string | null;
          feature: string;
          id: string;
          input_tokens: number;
          latency_ms: number;
          model: string;
          outcome: string | null;
          output_tokens: number;
          prompt_version: string;
          status: string;
          user_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          cost_usd_micros?: number;
          created_at?: string;
          error?: string | null;
          feature: string;
          id?: string;
          input_tokens?: number;
          latency_ms?: number;
          model: string;
          outcome?: string | null;
          output_tokens?: number;
          prompt_version: string;
          status: string;
          user_id?: string | null;
        };
        Update: {
          cost_usd_micros?: number;
          created_at?: string;
          error?: string | null;
          feature?: string;
          id?: string;
          input_tokens?: number;
          latency_ms?: number;
          model?: string;
          outcome?: string | null;
          output_tokens?: number;
          prompt_version?: string;
          status?: string;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "ai_requests_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      creative_contacts: {
        Row: {
          email: string | null;
          phone: string | null;
          updated_at: string;
          user_id: string;
          website: string | null;
        };
        ComputedFields: never;
        Insert: {
          email?: string | null;
          phone?: string | null;
          updated_at?: string;
          user_id: string;
          website?: string | null;
        };
        Update: {
          email?: string | null;
          phone?: string | null;
          updated_at?: string;
          user_id?: string;
          website?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "creative_contacts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "creative_profiles";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "creative_contacts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "public_creatives";
            referencedColumns: ["id"];
          },
        ];
      };
      creative_profiles: {
        Row: {
          about: string;
          created_at: string;
          location: string;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          services: string[];
          status: string;
          submitted_at: string;
          updated_at: string;
          user_id: string;
          video_url: string | null;
        };
        ComputedFields: never;
        Insert: {
          about: string;
          created_at?: string;
          location: string;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          services: string[];
          status?: string;
          submitted_at?: string;
          updated_at?: string;
          user_id: string;
          video_url?: string | null;
        };
        Update: {
          about?: string;
          created_at?: string;
          location?: string;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          services?: string[];
          status?: string;
          submitted_at?: string;
          updated_at?: string;
          user_id?: string;
          video_url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "creative_profiles_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "creative_profiles_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      notifications: {
        Row: {
          body: string;
          created_at: string;
          href: string | null;
          id: string;
          read_at: string | null;
          title: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          created_at?: string;
          href?: string | null;
          id?: string;
          read_at?: string | null;
          title: string;
          user_id: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          href?: string | null;
          id?: string;
          read_at?: string | null;
          title?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          account_type: string | null;
          avatar_url: string | null;
          created_at: string;
          display_name: string;
          id: string;
          is_admin: boolean;
          is_provider: boolean;
          suspended_at: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          account_type?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          display_name: string;
          id: string;
          is_admin?: boolean;
          is_provider?: boolean;
          suspended_at?: string | null;
          updated_at?: string;
        };
        Update: {
          account_type?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          display_name?: string;
          id?: string;
          is_admin?: boolean;
          is_provider?: boolean;
          suspended_at?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      public_creatives: {
        Row: {
          about: string;
          approved_at: string | null;
          display_name: string;
          id: string;
          location: string;
          photos: Json | null;
          search_text: string | null;
          services: string[];
          video_url: string | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: "creative_profiles_user_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Functions: {
      admin_users: {
        Args: Record<PropertyKey, never>;
        Returns: {
          account_type: string;
          created_at: string;
          creative_status: string;
          display_name: string;
          email: string;
          email_confirmed: boolean;
          id: string;
          is_admin: boolean;
          last_sign_in_at: string;
          search_text: string;
          suspended_at: string;
        }[];
      };
      get_creative_contact: {
        Args: { p_creative_id: string };
        Returns: {
          email: string;
          phone: string;
          website: string;
        }[];
      };
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      is_approved_creative: { Args: Record<PropertyKey, never>; Returns: boolean };
      review_creative_profile: { Args: { p_approve: boolean; p_note?: string; p_user_id: string }; Returns: undefined };
      set_user_suspended: { Args: { p_suspended: boolean; p_user_id: string }; Returns: undefined };
      submit_creative_profile: {
        Args: { p_about: string; p_location: string; p_services: string[] };
        Returns: undefined;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    keyof (DefaultSchema["Tables"] & DefaultSchema["Views"]) | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          city: string
          country: string
          created_at: string
          full_name: string
          id: string
          is_default: boolean
          line1: string
          line2: string | null
          phone: string | null
          postal_code: string
          region: string
          updated_at: string
          user_id: string
        }
        Insert: {
          city: string
          country: string
          created_at?: string
          full_name: string
          id?: string
          is_default?: boolean
          line1: string
          line2?: string | null
          phone?: string | null
          postal_code: string
          region: string
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string
          country?: string
          created_at?: string
          full_name?: string
          id?: string
          is_default?: boolean
          line1?: string
          line2?: string | null
          phone?: string | null
          postal_code?: string
          region?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      banners: {
        Row: {
          created_at: string
          cta_label: string | null
          id: string
          is_active: boolean
          link_target: string | null
          link_type: string
          name: string
          placement: string
          sort_order: number
          subtitle: string | null
          title: string | null
        }
        Insert: {
          created_at?: string
          cta_label?: string | null
          id?: string
          is_active?: boolean
          link_target?: string | null
          link_type?: string
          name: string
          placement?: string
          sort_order?: number
          subtitle?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string
          cta_label?: string | null
          id?: string
          is_active?: boolean
          link_target?: string | null
          link_type?: string
          name?: string
          placement?: string
          sort_order?: number
          subtitle?: string | null
          title?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          parent_id: string | null
          slug: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          parent_id?: string | null
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          parent_id?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_banners: {
        Row: {
          animation_type: string
          background_color: string | null
          created_at: string
          cta_label: string | null
          desktop_image_path: string | null
          display_order: number
          ends_at: string | null
          id: string
          is_active: boolean
          link_url: string
          mobile_image_path: string | null
          placement: string
          rotation_interval_ms: number
          starts_at: string | null
          subtitle: string | null
          target_device: string
          title: string
        }
        Insert: {
          animation_type?: string
          background_color?: string | null
          created_at?: string
          cta_label?: string | null
          desktop_image_path?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          is_active?: boolean
          link_url?: string
          mobile_image_path?: string | null
          placement: string
          rotation_interval_ms?: number
          starts_at?: string | null
          subtitle?: string | null
          target_device?: string
          title?: string
        }
        Update: {
          animation_type?: string
          background_color?: string | null
          created_at?: string
          cta_label?: string | null
          desktop_image_path?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          is_active?: boolean
          link_url?: string
          mobile_image_path?: string | null
          placement?: string
          rotation_interval_ms?: number
          starts_at?: string | null
          subtitle?: string | null
          target_device?: string
          title?: string
        }
        Relationships: []
      }
      hero_banners: {
        Row: {
          background_color: string | null
          created_at: string
          cta_label: string | null
          desktop_image_path: string | null
          display_order: number
          ends_at: string | null
          id: string
          is_active: boolean
          link_url: string
          mobile_image_path: string | null
          starts_at: string | null
          subtitle: string | null
          text_color: string | null
          title: string
        }
        Insert: {
          background_color?: string | null
          created_at?: string
          cta_label?: string | null
          desktop_image_path?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          is_active?: boolean
          link_url?: string
          mobile_image_path?: string | null
          starts_at?: string | null
          subtitle?: string | null
          text_color?: string | null
          title?: string
        }
        Update: {
          background_color?: string | null
          created_at?: string
          cta_label?: string | null
          desktop_image_path?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          is_active?: boolean
          link_url?: string
          mobile_image_path?: string | null
          starts_at?: string | null
          subtitle?: string | null
          text_color?: string | null
          title?: string
        }
        Relationships: []
      }
      home_content: {
        Row: {
          data: Json
          key: string
          updated_at: string
        }
        Insert: {
          data?: Json
          key: string
          updated_at?: string
        }
        Update: {
          data?: Json
          key?: string
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          color: string | null
          created_at: string
          id: string
          line_total_cents: number
          name: string
          order_id: string
          product_id: string | null
          quantity: number
          size: string | null
          sku: string | null
          unit_price_cents: number
          variant_id: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string
          id?: string
          line_total_cents: number
          name: string
          order_id: string
          product_id?: string | null
          quantity: number
          size?: string | null
          sku?: string | null
          unit_price_cents: number
          variant_id?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: string
          line_total_cents?: number
          name?: string
          order_id?: string
          product_id?: string | null
          quantity?: number
          size?: string | null
          sku?: string | null
          unit_price_cents?: number
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          currency: string
          email: string
          id: string
          payment_reference: string | null
          payment_status: string
          reserved_until: string | null
          shipping_address: Json | null
          shipping_cents: number
          shipping_method: string | null
          status: string
          subtotal_cents: number
          tax_breakdown: Json
          tax_cents: number
          total_cents: number
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          currency?: string
          email: string
          id?: string
          payment_reference?: string | null
          payment_status?: string
          reserved_until?: string | null
          shipping_address?: Json | null
          shipping_cents?: number
          shipping_method?: string | null
          status?: string
          subtotal_cents?: number
          tax_breakdown?: Json
          tax_cents?: number
          total_cents?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          currency?: string
          email?: string
          id?: string
          payment_reference?: string | null
          payment_status?: string
          reserved_until?: string | null
          shipping_address?: Json | null
          shipping_cents?: number
          shipping_method?: string | null
          status?: string
          subtotal_cents?: number
          tax_breakdown?: Json
          tax_cents?: number
          total_cents?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      pricing_rules: {
        Row: {
          fixed_add_cents: number
          fx_rate: number
          id: number
          markup_pct: number
          rounding: string
          shipping_cents: number
          updated_at: string
        }
        Insert: {
          fixed_add_cents?: number
          fx_rate?: number
          id?: number
          markup_pct?: number
          rounding?: string
          shipping_cents?: number
          updated_at?: string
        }
        Update: {
          fixed_add_cents?: number
          fx_rate?: number
          id?: number
          markup_pct?: number
          rounding?: string
          shipping_cents?: number
          updated_at?: string
        }
        Relationships: []
      }
      product_images: {
        Row: {
          alt_text: string | null
          created_at: string
          id: string
          product_id: string
          sort_order: number
          storage_path: string
          variant_id: string | null
        }
        Insert: {
          alt_text?: string | null
          created_at?: string
          id?: string
          product_id: string
          sort_order?: number
          storage_path: string
          variant_id?: string | null
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          id?: string
          product_id?: string
          sort_order?: number
          storage_path?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_images_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_reviews: {
        Row: {
          author_name: string
          body: string
          country: string | null
          created_at: string
          id: string
          is_hidden: boolean
          product_id: string
          rating: number
          source: string
          user_id: string | null
        }
        Insert: {
          author_name: string
          body?: string
          country?: string | null
          created_at?: string
          id?: string
          is_hidden?: boolean
          product_id: string
          rating: number
          source?: string
          user_id?: string | null
        }
        Update: {
          author_name?: string
          body?: string
          country?: string | null
          created_at?: string
          id?: string
          is_hidden?: boolean
          product_id?: string
          rating?: number
          source?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          active: boolean
          barcode: string | null
          color: string | null
          compare_at_price_cents: number | null
          cost_cents: number | null
          created_at: string
          currency: string
          id: string
          image_id: string | null
          low_stock_threshold: number
          price_cents: number
          product_id: string
          size: string | null
          sku: string
          stock_quantity: number
        }
        Insert: {
          active?: boolean
          barcode?: string | null
          color?: string | null
          compare_at_price_cents?: number | null
          cost_cents?: number | null
          created_at?: string
          currency?: string
          id?: string
          image_id?: string | null
          low_stock_threshold?: number
          price_cents: number
          product_id: string
          size?: string | null
          sku: string
          stock_quantity?: number
        }
        Update: {
          active?: boolean
          barcode?: string | null
          color?: string | null
          compare_at_price_cents?: number | null
          cost_cents?: number | null
          created_at?: string
          currency?: string
          id?: string
          image_id?: string | null
          low_stock_threshold?: number
          price_cents?: number
          product_id?: string
          size?: string | null
          sku?: string
          stock_quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_image_id_fkey"
            columns: ["image_id"]
            isOneToOne: false
            referencedRelation: "product_images"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          age_max_months: number | null
          age_min_months: number | null
          brand: string | null
          care_instructions: string | null
          category_id: string | null
          condition: string
          created_at: string
          description: string | null
          featured: boolean
          height_cm: number | null
          id: string
          key_features: string[]
          length_cm: number | null
          material: string | null
          mpn: string | null
          name: string
          product_banner: Json | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          source_url: string | null
          specifications: Json
          status: string
          tags: string[]
          updated_at: string
          video_url: string | null
          weight_grams: number | null
          whats_in_box: string[]
          width_cm: number | null
        }
        Insert: {
          age_max_months?: number | null
          age_min_months?: number | null
          brand?: string | null
          care_instructions?: string | null
          category_id?: string | null
          condition?: string
          created_at?: string
          description?: string | null
          featured?: boolean
          height_cm?: number | null
          id?: string
          key_features?: string[]
          length_cm?: number | null
          material?: string | null
          mpn?: string | null
          name: string
          product_banner?: Json | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          source_url?: string | null
          specifications?: Json
          status?: string
          tags?: string[]
          updated_at?: string
          video_url?: string | null
          weight_grams?: number | null
          whats_in_box?: string[]
          width_cm?: number | null
        }
        Update: {
          age_max_months?: number | null
          age_min_months?: number | null
          brand?: string | null
          care_instructions?: string | null
          category_id?: string | null
          condition?: string
          created_at?: string
          description?: string | null
          featured?: boolean
          height_cm?: number | null
          id?: string
          key_features?: string[]
          length_cm?: number | null
          material?: string | null
          mpn?: string | null
          name?: string
          product_banner?: Json | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          source_url?: string | null
          specifications?: Json
          status?: string
          tags?: string[]
          updated_at?: string
          video_url?: string | null
          weight_grams?: number | null
          whats_in_box?: string[]
          width_cm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      promotions: {
        Row: {
          created_at: string
          display_order: number
          id: string
          image_path: string | null
          is_active: boolean
          link_url: string | null
          placement: string
          product_id: string | null
          subtitle: string | null
          title: string | null
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          image_path?: string | null
          is_active?: boolean
          link_url?: string | null
          placement?: string
          product_id?: string | null
          subtitle?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          image_path?: string | null
          is_active?: boolean
          link_url?: string | null
          placement?: string
          product_id?: string | null
          subtitle?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promotions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      variant_costs: {
        Row: {
          cost_cents: number
          variant_id: string
        }
        Insert: {
          cost_cents: number
          variant_id: string
        }
        Update: {
          cost_cents?: number
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "variant_costs_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: true
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      wishlists: {
        Row: {
          created_at: string
          id: string
          product_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_purchased: {
        Args: { _product_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      place_order: {
        Args: {
          _address: Json
          _currency: string
          _email: string
          _items: Json
          _shipping_cents: number
          _shipping_method: string
          _tax_breakdown: Json
          _tax_cents: number
          _user_id: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const


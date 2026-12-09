// Generated from the Supabase schema. Regenerate after schema changes.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Required extends keyof Row> = {
  Row: Row;
  Insert: Partial<Row> & Pick<Row, Required>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.18";
  };
  public: {
    Tables: {
      admins: Table<{ created_at: string; disabled_at: string | null; email: string }, "email">;
      page_views: Table<
        {
          browser: string | null;
          city: string | null;
          country: string | null;
          created_at: string;
          device: "desktop" | "mobile" | "tablet";
          id: number;
          ip: string | null;
          os: string | null;
          path: string;
          referrer_host: string | null;
          region: string | null;
          session_id: string | null;
          title: string | null;
          utm_source: string | null;
          visitor_id: string;
        },
        "path" | "visitor_id"
      >;
      consent_log: Table<
        { analytics: boolean; consent_id: string; created_at: string; id: number; notice_version: number },
        "analytics" | "consent_id" | "notice_version"
      >;
      capabilities: Table<
        {
          body: string;
          id: string;
          published: boolean;
          short_body: string;
          sort: number;
          title: string;
          updated_at: string;
        },
        "title"
      >;
      enquiries: Table<
        {
          admin_notes: string;
          booking_start: string | null;
          booking_uid: string | null;
          budget: string;
          company: string;
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          service: string;
          status: string;
          timeline: string;
          updated_at: string;
          whatsapp: string;
        },
        "email" | "message" | "name"
      >;
      experience: Table<
        {
          end_date: string | null;
          highlights: string;
          id: string;
          meta: string;
          org: string;
          published: boolean;
          sort: number;
          start_date: string;
          summary: string;
          title: string;
          updated_at: string;
        },
        "org" | "start_date" | "title"
      >;
      media: Table<
        {
          alt: string;
          created_at: string;
          height: number | null;
          id: string;
          mime: string;
          path: string;
          size_bytes: number;
          width: number | null;
        },
        "path"
      >;
      messages: Table<
        {
          admin_notes: string;
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          status: string;
          updated_at: string;
          whatsapp: string;
        },
        "email" | "message" | "name"
      >;
      page_blocks: Table<
        { content: Json; key: string; page: string; updated_at: string },
        "key" | "page"
      >;
      process_steps: Table<
        { body: string; id: string; sort: number; title: string; updated_at: string },
        "title"
      >;
      projects: Table<
        {
          created_at: string;
          download_label: string;
          download_url: string | null;
          featured: boolean;
          id: string;
          image_alt: string;
          image_path: string | null;
          live_url: string | null;
          logo_path: string | null;
          published: boolean;
          role: string;
          slug: string;
          sort: number;
          summary: string;
          tags: string[];
          title: string;
          updated_at: string;
          year: string;
        },
        "slug" | "title"
      >;
      services: Table<
        {
          body: string;
          id: string;
          published: boolean;
          sort: number;
          tags: string[];
          title: string;
          updated_at: string;
        },
        "title"
      >;
      site_settings: Table<
        {
          budget_options: string[];
          cal_link: string;
          cv_path: string | null;
          display_name: string;
          email: string;
          full_name: string;
          github_url: string;
          id: boolean;
          linkedin_url: string;
          location: string;
          motto: string;
          recaptcha_enabled: boolean;
          recaptcha_min_score: number;
          recaptcha_site_key: string;
          og_image_path: string | null;
          phone: string;
          portrait_alt: string;
          portrait_path: string | null;
          role_line: string;
          seo_description: string;
          seo_title: string;
          service_options: string[];
          taglines: string[];
          timeline_options: string[];
          updated_at: string;
          whatsapp: string;
        },
        never
      >;
      faqs: Table<
        { answer: string; id: string; published: boolean; question: string; sort: number; updated_at: string },
        "question"
      >;
      mail_log: Table<
        {
          body_html: string | null;
          body_text: string | null;
          created_at: string;
          detail: string;
          id: string;
          kind: string;
          message_id: string | null;
          ref_id: string | null;
          ref_type: string | null;
          reply_to: string | null;
          resent_from: string | null;
          status: string;
          subject: string;
          to_email: string;
        },
        "kind" | "to_email"
      >;
      mail_settings: Table<
        {
          dkim_selector: string;
          enabled: boolean;
          from_email: string;
          from_name: string;
          host: string;
          id: boolean;
          log_retention_days: number;
          log_store_content: boolean;
          notify_email: string;
          notify_enquiries: boolean;
          notify_messages: boolean;
          port: number;
          security: string;
          updated_at: string;
          username: string;
        },
        never
      >;
      mail_templates: Table<
        { body: string; enabled: boolean; format: string; key: string; label: string; subject: string; updated_at: string },
        "key" | "label"
      >;
      whatsapp_messages: Table<
        {
          body: string;
          contact_name: string;
          created_at: string;
          detail: string;
          direction: string;
          id: string;
          kind: string;
          msg_type: string;
          ref_id: string | null;
          ref_type: string | null;
          status: string;
          wa_id: string;
          wa_message_id: string | null;
        },
        "direction" | "kind" | "wa_id"
      >;
      whatsapp_settings: Table<
        {
          autoreply_body: string;
          autoreply_cooldown_hours: number;
          autoreply_enabled: boolean;
          business_account_id: string;
          display_number: string;
          enabled: boolean;
          form_template_enabled: boolean;
          form_template_lang: string;
          form_template_name: string;
          graph_version: string;
          id: boolean;
          notify_email: boolean;
          phone_number_id: string;
          updated_at: string;
          verify_token: string;
        },
        never
      >;
      skills: Table<
        { id: string; name: string; published: boolean; sort: number; updated_at: string },
        "name"
      >;
    };
    Views: { [_ in never]: never };
    Functions: {
      admin_add: { Args: { p_email: string }; Returns: undefined };
      admin_list: { Args: never; Returns: { created_at: string; email: string }[] };
      admin_remove: { Args: { p_email: string }; Returns: undefined };
      analytics_summary: { Args: { p_days: number }; Returns: Json };
      consent_summary: { Args: { p_days: number }; Returns: Json };
      record_consent: {
        Args: { p_analytics: boolean; p_consent_id: string; p_gate: string; p_version: number };
        Returns: undefined;
      };
      record_page_view: {
        Args: {
          p_browser: string;
          p_city: string;
          p_country: string;
          p_device: string;
          p_gate: string;
          p_ip: string;
          p_os: string;
          p_path: string;
          p_referrer_host: string;
          p_region: string;
          p_session_id: string | null;
          p_title: string;
          p_utm_source: string;
          p_visitor_id: string;
        };
        Returns: undefined;
      };
      am_i_admin: { Args: never; Returns: boolean };
      mail_log_begin: {
        Args: {
          p_gate: string;
          p_kind: string;
          p_ref_id: string | null;
          p_ref_type: string | null;
          p_subject: string;
          p_to: string;
        };
        Returns: Json;
      };
      mail_log_finish: {
        Args: { p_detail: string; p_gate: string; p_id: string; p_message_id: string | null; p_status: string };
        Returns: undefined;
      };
      mail_log_open: {
        Args: {
          p_gate: string;
          p_html?: string | null;
          p_kind: string;
          p_ref_id: string | null;
          p_ref_type: string | null;
          p_reply_to?: string | null;
          p_resent_from?: string | null;
          p_subject: string;
          p_text?: string | null;
          p_to: string;
        };
        Returns: Json;
      };
      mail_log_stats: { Args: never; Returns: Json };
      mail_runtime: { Args: { p_gate: string }; Returns: Json };
      mail_secret_status: { Args: never; Returns: Json };
      mail_set_secret: { Args: { p_gate_hash: string; p_password_enc: string | null }; Returns: undefined };
      recaptcha_runtime: { Args: { p_gate: string }; Returns: string | null };
      recaptcha_secret_set: { Args: never; Returns: boolean };
      recaptcha_set_secret: { Args: { p_gate_hash: string; p_secret_enc: string | null }; Returns: undefined };
      whatsapp_log_finish: {
        Args: { p_detail: string; p_gate: string; p_id: string; p_status: string; p_wamid: string | null };
        Returns: undefined;
      };
      whatsapp_log_inbound: {
        Args: { p_body: string; p_gate: string; p_name: string; p_type: string; p_wa_id: string; p_wamid: string };
        Returns: Json;
      };
      whatsapp_log_outbound: {
        Args: {
          p_body: string;
          p_gate: string;
          p_kind: string;
          p_name: string;
          p_ref_id: string | null;
          p_ref_type: string | null;
          p_wa_id: string;
        };
        Returns: string;
      };
      whatsapp_runtime: { Args: { p_gate: string }; Returns: Json };
      whatsapp_secret_status: { Args: never; Returns: Json };
      whatsapp_set_secret: {
        Args: { p_app_secret_enc: string | null; p_gate_hash: string; p_token_enc: string | null };
        Returns: undefined;
      };
      whatsapp_status_update: { Args: { p_detail: string; p_gate: string; p_status: string; p_wamid: string }; Returns: undefined };
      reorder_rows: { Args: { p_table: string; p_ids: string[] }; Returns: undefined };
      submit_enquiry: {
        Args: {
          p_budget: string;
          p_company: string;
          p_email: string;
          p_message: string;
          p_name: string;
          p_service: string;
          p_timeline: string;
          p_whatsapp: string;
        };
        Returns: string;
      };
      submit_message: {
        Args: { p_email: string; p_message: string; p_name: string; p_whatsapp: string };
        Returns: string;
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

export type TableName = keyof Database["public"]["Tables"];
export type Row<T extends TableName> = Database["public"]["Tables"][T]["Row"];

"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import MigdalorHomeFeed from "@/components/member/MigdalorHomeFeed";

export default function HomePage() {
  const [member, setMember] = useState<{ full_name: string; subscription_tier: string } | null>(null);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("members")
        .select("full_name, subscription_tier")
        .eq("id", user.id)
        .single();
      if (data) setMember(data);
    }
    load();
  }, []);

  return <MigdalorHomeFeed member={member} />;
}

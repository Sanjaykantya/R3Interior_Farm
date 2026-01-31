import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type InsertInquiry } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useCreateInquiry() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertInquiry) => {
      // 1. Save to local database
      const validated = api.inquiries.create.input.parse(data);
      const res = await fetch(api.inquiries.create.path, {
        method: api.inquiries.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.inquiries.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to submit inquiry to database');
      }

      const dbResponse = await res.json();
      const savedInquiry = api.inquiries.create.responses[201].parse(dbResponse);

      // 2. Send to n8n Webhook for Telegram automation
      try {
        const n8nResponse = await fetch("https://sanjaykantya.app.n8n.cloud/webhook/c8372a34-b733-4813-a6e1-8145482392aa", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            city: data.city,
            message: data.requirement,
          }),
        });

        if (!n8nResponse.ok) {
          console.error("n8n webhook failed with status:", n8nResponse.status);
        }
      } catch (e) {
        console.error("Error sending to n8n webhook:", e);
      }

      return savedInquiry;
    },
    onSuccess: () => {
      toast({
        title: "Success! Inquiry Received",
        description: "Your request has been sent instantly. Our team will contact you shortly.",
        className: "bg-primary text-primary-foreground border-none",
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

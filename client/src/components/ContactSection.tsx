import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { SectionHeading } from "./ui/SectionHeading";
import { motion } from "framer-motion";
import { Phone, MapPin, Mail } from "lucide-react";

export function ContactSection() {
  const { mutate, isPending } = useCreateInquiry();

  const form = useForm({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      city: "",
      requirement: "",
    },
  });

  const onSubmit = (data: any) => {
    mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0a0a0a]">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <SectionHeading
          title="Begin Your Journey"
          subtitle="Contact Us"
          centered={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-3xl font-serif mb-6 text-white">Visit Our Studio</h3>
              <p className="text-white/50 text-xl font-light leading-relaxed">
                Ready to begin your journey with R3 Interior Farm & Builder? Our design architects are ready to transform your vision into an ultra-luxury reality.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-none border border-white/10 text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">Headquarters</h4>
                  <p className="text-white/60">R3 Interior Farm & Builder<br />Rawan Gate, Chomu, 303702<br />Jaipur, Rajasthan, India</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-none border border-white/10 text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">Phone</h4>
                  <p className="text-white/60">+91 99999 00000<br />+91 40 4444 8888</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-none border border-white/10 text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">Email</h4>
                  <p className="text-white/80 font-medium">hello@r3interiorbuilder.com</p>
                  <p className="text-white/80 font-medium">projects@r3interiorbuilder.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-sm"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80 uppercase tracking-wider text-xs">Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your Name"
                          {...field}
                          className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80 uppercase tracking-wider text-xs">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="email@example.com"
                            {...field}
                            className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80 uppercase tracking-wider text-xs">Phone</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+91..."
                            {...field}
                            className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80 uppercase tracking-wider text-xs">City</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Mumbai"
                          {...field}
                          className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="requirement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80 uppercase tracking-wider text-xs">Requirement</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your vision..."
                          {...field}
                          className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 min-h-[100px] resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-primary text-black hover:bg-white text-sm uppercase font-bold tracking-widest py-6 rounded-none transition-all duration-300"
                >
                  {isPending ? "Sending..." : "Request Consultation"}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

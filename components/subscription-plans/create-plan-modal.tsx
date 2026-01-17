"use client";

import { Button } from "#/packages/ui/src/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "#/packages/ui/src/components/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  ReactHookForm,
  z,
  zodResolver,
} from "#/packages/ui/src/components/form";
import { Input } from "#/packages/ui/src/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/packages/ui/src/components/select";
import { Switch } from "#/packages/ui/src/components/switch";
import { Textarea } from "#/packages/ui/src/components/textarea";
import { useState } from "react";

const subscriptionPlanSchema = z.object({
  name: z.string().min(1, "Plan adı gereklidir"),
  description: z.string().min(1, "Plan açıklaması gereklidir"),
  price: z.number().min(0, "Fiyat 0'dan büyük olmalıdır"),
  currency: z.enum(["TRY", "USD", "EUR"]),
  interval: z.enum(["monthly", "yearly"]),
  trialPeriodDays: z.number().min(0).optional(),
  hasTrialPeriod: z.boolean(),
  features: z.string().min(1, "En az bir özellik belirtilmelidir"),
  status: z.enum(["active", "inactive"]),
});

type SubscriptionPlanForm = z.infer<typeof subscriptionPlanSchema>;

interface CreatePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (plan: SubscriptionPlanForm) => void;
}

export function CreatePlanModal({
  isOpen,
  onClose,
  onSubmit,
}: CreatePlanModalProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = ReactHookForm.useForm({
    resolver: zodResolver(subscriptionPlanSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      currency: "TRY" as const,
      interval: "monthly" as const,
      trialPeriodDays: 0,
      hasTrialPeriod: false,
      features: "",
      status: "active" as const,
    },
  });

  const hasTrialPeriod = form.watch("hasTrialPeriod");

  const handleSubmit = async (data: SubscriptionPlanForm) => {
    setIsLoading(true);
    try {
      // TODO: İyzico API'sine plan oluşturma isteği gönderilecek
      const processedData = {
        ...data,
        trialPeriodDays: data.hasTrialPeriod ? data.trialPeriodDays : undefined,
      };
      onSubmit(processedData);
      form.reset();
      onClose();
    } catch (error) {
      console.error("Plan oluşturma hatası:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Yeni Abonelik Planı Oluştur</DialogTitle>
          <DialogDescription>
            İyzico'da yeni bir abonelik planı oluşturun. Tüm alanları dikkatli
            bir şekilde doldurun.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            {/* Plan Temel Bilgileri */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Plan Bilgileri</h3>

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Plan Adı</FormLabel>
                    <FormControl>
                      <Input placeholder="Temel Plan" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Plan Açıklaması</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Bu plan küçük işletmeler için ideal..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Plan Durumu</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Plan durumunu seçin" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="active">Aktif</SelectItem>
                        <SelectItem value="inactive">Pasif</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Fiyatlandırma */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Fiyatlandırma</h3>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fiyat</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="99.99"
                          {...field}
                          onChange={(e) =>
                            field.onChange(parseFloat(e.target.value) || 0)
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="currency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Para Birimi</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="TRY">TRY (₺)</SelectItem>
                          <SelectItem value="USD">USD ($)</SelectItem>
                          <SelectItem value="EUR">EUR (€)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="interval"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Faturalandırma Döngüsü</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="monthly">Aylık</SelectItem>
                        <SelectItem value="yearly">Yıllık</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Deneme Süresi */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Deneme Süresi</h3>

              <FormField
                control={form.control}
                name="hasTrialPeriod"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        Ücretsiz deneme süresi
                      </FormLabel>
                      <FormDescription>
                        Müşterilerin planı ücretsiz deneyebileceği süre
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {hasTrialPeriod && (
                <FormField
                  control={form.control}
                  name="trialPeriodDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Deneme Süresi (Gün)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="7"
                          {...field}
                          onChange={(e) =>
                            field.onChange(parseInt(e.target.value) || 0)
                          }
                        />
                      </FormControl>
                      <FormDescription>
                        Müşterinin ücretsiz deneyebileceği gün sayısı
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            {/* Özellikler */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Plan Özellikleri</h3>

              <FormField
                control={form.control}
                name="features"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Özellikler</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Her satıra bir özellik yazın:&#10;✓ 5 Proje&#10;✓ Temel Destek&#10;✓ 1 GB Depolama"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Her satıra bir özellik yazın. Bu özellikler plan kartında
                      listelenecektir.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
              >
                İptal
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Oluşturuluyor..." : "Plan Oluştur"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

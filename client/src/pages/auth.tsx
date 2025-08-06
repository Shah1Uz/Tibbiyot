import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { apiRequest } from "@/lib/queryClient";
import { FaGoogle } from "react-icons/fa";
import { Phone, Shield, UserCheck } from "lucide-react";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [step, setStep] = useState<"phone" | "verify">("phone");
  const [sentCode, setSentCode] = useState("");

  const sendCodeMutation = useMutation({
    mutationFn: async (phoneNumber: string) => {
      return await apiRequest("/api/auth/phone/send-code", {
        method: "POST",
        body: { phoneNumber },
      });
    },
    onSuccess: (data: any) => {
      setStep("verify");
      setSentCode(data.code); // Only for demo - remove in production
      toast({
        title: t("verification_code_sent"),
        description: t("check_sms_for_code"),
      });
    },
    onError: (error: Error) => {
      toast({
        title: t("error"),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const verifyCodeMutation = useMutation({
    mutationFn: async ({ phoneNumber, code }: { phoneNumber: string; code: string }) => {
      return await apiRequest("/api/auth/phone/verify", {
        method: "POST",
        body: { phoneNumber, code },
      });
    },
    onSuccess: () => {
      toast({
        title: t("login_successful"),
        description: t("welcome_to_app"),
      });
      setLocation("/");
    },
    onError: (error: Error) => {
      toast({
        title: t("verification_failed"),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSendCode = () => {
    if (!phoneNumber.match(/^\+998\d{9}$/)) {
      toast({
        title: t("invalid_phone"),
        description: t("phone_format_error"),
        variant: "destructive",
      });
      return;
    }
    sendCodeMutation.mutate(phoneNumber);
  };

  const handleVerifyCode = () => {
    if (verificationCode.length !== 6) {
      toast({
        title: t("invalid_code"),
        description: t("code_6_digits"),
        variant: "destructive",
      });
      return;
    }
    verifyCodeMutation.mutate({ phoneNumber, code: verificationCode });
  };

  const handleGoogleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">{t("welcome")}</CardTitle>
          <CardDescription>{t("login_to_continue")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="google" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="google" data-testid="tab-google">
                <FaGoogle className="w-4 h-4 mr-2" />
                Google
              </TabsTrigger>
              <TabsTrigger value="phone" data-testid="tab-phone">
                <Phone className="w-4 h-4 mr-2" />
                {t("phone")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="google" className="space-y-4">
              <div className="text-center space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Shield className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {t("secure_google_login")}
                  </p>
                </div>
                <Button
                  onClick={handleGoogleLogin}
                  className="w-full"
                  size="lg"
                  data-testid="button-google-login"
                >
                  <FaGoogle className="w-5 h-5 mr-2" />
                  {t("continue_with_google")}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="phone" className="space-y-4">
              {step === "phone" ? (
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Phone className="w-8 h-8 mx-auto text-green-600 dark:text-green-400 mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {t("uzbek_phone_verification")}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t("phone_number")}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+998901234567"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      data-testid="input-phone"
                    />
                    <p className="text-xs text-gray-500">{t("phone_format_hint")}</p>
                  </div>

                  <Button
                    onClick={handleSendCode}
                    disabled={sendCodeMutation.isPending}
                    className="w-full"
                    size="lg"
                    data-testid="button-send-code"
                  >
                    {sendCodeMutation.isPending ? t("sending") : t("send_verification_code")}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <UserCheck className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {t("code_sent_to")} {phoneNumber}
                    </p>
                    {/* Demo only - remove in production */}
                    {sentCode && (
                      <p className="text-xs text-orange-600 mt-2">
                        Demo code: {sentCode}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">{t("verification_code")}</Label>
                    <Input
                      id="code"
                      type="text"
                      placeholder="123456"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      maxLength={6}
                      data-testid="input-verification-code"
                    />
                  </div>

                  <div className="space-y-2">
                    <Button
                      onClick={handleVerifyCode}
                      disabled={verifyCodeMutation.isPending}
                      className="w-full"
                      size="lg"
                      data-testid="button-verify-code"
                    >
                      {verifyCodeMutation.isPending ? t("verifying") : t("verify_code")}
                    </Button>
                    
                    <Button
                      onClick={() => setStep("phone")}
                      variant="outline"
                      className="w-full"
                      data-testid="button-back"
                    >
                      {t("back")}
                    </Button>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
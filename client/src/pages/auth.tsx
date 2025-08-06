import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { FaGoogle } from "react-icons/fa";
import { Shield, Users, Heart } from "lucide-react";

export default function AuthPage() {
  const { t } = useLanguage();

  const handleGoogleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl border-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            {t("welcome")}
          </CardTitle>
          <CardDescription className="text-lg text-gray-600 dark:text-gray-300">
            {t("medical_app_description")}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Users className="w-6 h-6 mx-auto text-blue-600 dark:text-blue-400 mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-300">{t("find_hospitals")}</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Shield className="w-6 h-6 mx-auto text-green-600 dark:text-green-400 mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-300">{t("secure_access")}</p>
            </div>
          </div>

          <div className="text-center space-y-4">
            <div className="p-6 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
              <FaGoogle className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400 mb-3" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                {t("quick_secure_access")}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {t("google_login_description")}
              </p>
              <Button
                onClick={handleGoogleLogin}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200"
                size="lg"
                data-testid="button-google-login"
              >
                <FaGoogle className="w-5 h-5 mr-3" />
                {t("continue_with_google")}
              </Button>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t("secure_login_notice")}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
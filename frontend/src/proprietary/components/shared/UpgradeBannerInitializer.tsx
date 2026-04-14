import { useEffect } from "react";
import { useBanner } from "@app/contexts/BannerContext";
import UpgradeBanner from "@app/components/shared/UpgradeBanner";
import { useAppConfig } from "@app/contexts/AppConfigContext";

export function UpgradeBannerInitializer() {
  const { setBanner } = useBanner();
  const { config } = useAppConfig();

  useEffect(() => {
    setBanner(config?.homelabEdition ? null : <UpgradeBanner />);
    return () => {
      setBanner(null);
    };
  }, [config?.homelabEdition, setBanner]);

  return null;
}

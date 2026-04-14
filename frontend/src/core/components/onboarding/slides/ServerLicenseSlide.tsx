import React from "react";
import { Trans } from "react-i18next";
import { SlideConfig, LicenseNotice } from "@app/types/types";
import { UNIFIED_CIRCLE_CONFIG } from "@app/components/onboarding/slides/unifiedBackgroundConfig";
import i18n from "@app/i18n";

interface ServerLicenseSlideProps {
  licenseNotice?: LicenseNotice;
}

export default function ServerLicenseSlide({ licenseNotice }: ServerLicenseSlideProps = {}): SlideConfig {
  const totalUsers = licenseNotice?.totalUsers ?? null;
  const isOverLimit = licenseNotice?.isOverLimit ?? false;
  const formattedTotalUsers = totalUsers != null ? totalUsers.toLocaleString() : null;
  const title = isOverLimit
    ? i18n.t("onboarding.serverLicense.overLimitTitle", "Homelab Edition Ready")
    : i18n.t("onboarding.serverLicense.freeTitle", "Homelab Edition");
  const key = isOverLimit ? "server-license-over-limit" : "server-license";

  const overLimitBody = (
    <Trans
      i18nKey="onboarding.serverLicense.overLimitBody"
      values={{ totalUsers: formattedTotalUsers }}
      components={{
        strong: <strong />,
      }}
      defaults="This server is running the <strong>homelab edition</strong>. Your current workspace with <strong>{{totalUsers}}</strong> users keeps full access to SSO, PDF text editing, and advanced admin features without seat limits."
    />
  );

  const freeBody = (
    <Trans
      i18nKey="onboarding.serverLicense.freeBody"
      components={{
        strong: <strong />,
      }}
      defaults="This server is running the <strong>homelab edition</strong> with the full feature set enabled, including <strong>unlimited users</strong>, <strong>SSO</strong>, and <strong>PDF text editing</strong>."
    />
  );

  const body = isOverLimit ? overLimitBody : freeBody;

  return {
    key,
    title,
    body,
    background: {
      gradientStops: isOverLimit ? ["#F472B6", "#8B5CF6"] : ["#F97316", "#F59E0B"],
      circles: UNIFIED_CIRCLE_CONFIG,
    },
  };
}

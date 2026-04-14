import React from "react";
import { Button, ButtonProps } from "@mantine/core";
import { useTranslation } from "react-i18next";
import { useUpdateSeats } from "@app/contexts/UpdateSeatsContext";
import { useAppConfig } from "@app/contexts/AppConfigContext";

interface UpdateSeatsButtonProps extends Omit<ButtonProps, "onClick" | "loading"> {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export const UpdateSeatsButton: React.FC<UpdateSeatsButtonProps> = ({ onSuccess, onError, ...buttonProps }) => {
  const { t } = useTranslation();
  const { config } = useAppConfig();
  const { openUpdateSeats, isLoading } = useUpdateSeats();

  if (config?.homelabEdition) {
    return null;
  }

  const handleClick = async () => {
    await openUpdateSeats({
      onSuccess,
      onError,
    });
  };

  return (
    <Button variant="outline" onClick={handleClick} loading={isLoading} {...buttonProps}>
      {t("billing.updateSeats", "Update Seats")}
    </Button>
  );
};

export default UpdateSeatsButton;

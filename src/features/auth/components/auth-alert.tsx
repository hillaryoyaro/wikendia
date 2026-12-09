type AuthAlertProps = {
  variant?: "error" | "success";
  children: React.ReactNode;
};

const styles = {
  error: "bg-red-50 text-red-600",
  success: "bg-green-50 text-green-700",
};

export const AuthAlert = ({ variant = "error", children }: AuthAlertProps) => (
  <p
    role={variant === "error" ? "alert" : "status"}
    className={`rounded-xl px-3 py-2.5 text-sm ${styles[variant]}`}
  >
    {children}
  </p>
);
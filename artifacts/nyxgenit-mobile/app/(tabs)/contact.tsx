import React, { useState } from "react";
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import {
  submitContact,
  ApiError,
} from "@workspace/api-client-react";

import {
  Body,
  BrandButton,
  Card,
  Eyebrow,
  FONT,
  H1,
} from "@/components/Brand";
import { STUDIO_EMAIL } from "@/constants/brandData";
import { useColors } from "@/hooks/useColors";

const SERVICES = [
  "Digital & Social Marketing",
  "B2B / B2C Lead Generation",
  "AI SEO / AEO / GEO",
  "Web & Software Development",
  "AI Integration & Automation",
  "HubSpot / Salesforce / Marketo",
  "Lead Closing",
  "Customer Support",
  "Other / Not Sure Yet",
];

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const EMPTY: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errs: Partial<Record<keyof FormState, string>> = {};
  if (form.name.trim().length < 2)
    errs.name = "Name must be at least 2 characters";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errs.email = "Please enter a valid email";
  if (!form.service) errs.service = "Please select a service";
  if (form.message.trim().length < 10)
    errs.message = "Message must be at least 10 characters";
  return errs;
}

export default function ContactScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async () => {
    const v = validate(form);
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim(),
        ...(form.company.trim() ? { company: form.company.trim() } : {}),
        ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
      });
      setSubmitted(true);
    } catch (err) {
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
        const detail =
          err.data &&
          typeof err.data === "object" &&
          "detail" in err.data
            ? String((err.data as { detail?: unknown }).detail ?? "")
            : "";
        setSubmitError(detail || "Please check your details and try again.");
      } else {
        const subject = encodeURIComponent(
          `Inquiry: ${form.service || "New project"}`,
        );
        const bodyParts = [
          `Name: ${form.name}`,
          form.company ? `Company: ${form.company}` : null,
          `Email: ${form.email}`,
          form.phone ? `Phone: ${form.phone}` : null,
          `Service: ${form.service}`,
          "",
          form.message,
        ].filter(Boolean);
        const mailtoBody = encodeURIComponent(bodyParts.join("\n"));
        const mailto = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${mailtoBody}`;
        Linking.openURL(mailto).catch(() => {});
        setSubmitError(
          "We couldn't reach the server right now, so we opened your email app so your message isn't lost.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const ScrollComponent = isWeb ? ScrollView : KeyboardAwareScrollView;

  return (
    <ScrollComponent
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: (isWeb ? 67 : insets.top) + 8,
        paddingBottom: 160,
        paddingHorizontal: 20,
      }}
      keyboardShouldPersistTaps="handled"
      bottomOffset={20}
    >
      <View style={{ paddingTop: 28 }}>
        <Eyebrow>Contact us</Eyebrow>
        <H1 style={{ marginTop: 18, fontSize: 36, lineHeight: 40 }}>
          Tell us about{" "}
          <H1
            style={{
              fontSize: 36,
              lineHeight: 40,
              color: colors.primary,
            }}
          >
            your goals.
          </H1>
        </H1>
        <Body muted style={{ marginTop: 14, fontSize: 15 }}>
          A senior strategist replies within one business day. No bots, no
          drip sequences.
        </Body>
      </View>

      <View style={{ flexDirection: "row", gap: 10, marginTop: 22 }}>
        <Pressable
          style={({ pressed }) => [
            styles.quickAction,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={() =>
            Linking.openURL(`mailto:${STUDIO_EMAIL}`).catch(() => {})
          }
        >
          <Feather name="mail" size={18} color={colors.primary} />
          <Body style={{ fontFamily: FONT.bold, fontSize: 13, marginTop: 6 }}>
            Email
          </Body>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.quickAction,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={() =>
            Linking.openURL("tel:+917009956389").catch(() => {})
          }
        >
          <Feather name="phone" size={18} color={colors.primary} />
          <Body style={{ fontFamily: FONT.bold, fontSize: 13, marginTop: 6 }}>
            Call IN
          </Body>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.quickAction,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={() =>
            Linking.openURL("tel:+17073546709").catch(() => {})
          }
        >
          <Feather name="phone" size={18} color={colors.primary} />
          <Body style={{ fontFamily: FONT.bold, fontSize: 13, marginTop: 6 }}>
            Call US
          </Body>
        </Pressable>
      </View>

      {submitted ? (
        <Card style={{ marginTop: 24, alignItems: "center", padding: 30 }}>
          <View
            style={[
              styles.successIcon,
              { backgroundColor: colors.primary + "1F" },
            ]}
          >
            <Feather name="check" size={26} color={colors.primary} />
          </View>
          <Body
            style={{
              fontFamily: FONT.extrabold,
              fontSize: 22,
              marginTop: 16,
              letterSpacing: -0.5,
            }}
          >
            Message sent.
          </Body>
          <Body muted style={{ textAlign: "center", marginTop: 8 }}>
            Thanks, your inquiry has landed with our team. A senior strategist
            will reply within one business day.
          </Body>
          <View style={{ marginTop: 22, alignSelf: "stretch" }}>
            <BrandButton
              label="Send another"
              variant="outline"
              onPress={() => {
                setForm(EMPTY);
                setErrors({});
                setSubmitted(false);
                setSubmitError(null);
              }}
            />
          </View>
        </Card>
      ) : (
        <Card style={{ marginTop: 24, padding: 22, gap: 14 }}>
          <FormField
            label="Your name"
            value={form.name}
            onChangeText={(t) => update("name", t)}
            placeholder="Jane Doe"
            error={errors.name}
            autoCapitalize="words"
          />
          <FormField
            label="Company"
            value={form.company}
            onChangeText={(t) => update("company", t)}
            placeholder="Acme Inc. (optional)"
          />
          <FormField
            label="Work email"
            value={form.email}
            onChangeText={(t) => update("email", t)}
            placeholder="you@company.com"
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormField
            label="Phone"
            value={form.phone}
            onChangeText={(t) => update("phone", t)}
            placeholder="+1 555 123 4567 (optional)"
            keyboardType="phone-pad"
          />

          <View>
            <Text
              style={[
                styles.label,
                { color: colors.foreground, fontFamily: FONT.bold },
              ]}
            >
              Service of interest
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingVertical: 8 }}
            >
              {SERVICES.map((s) => {
                const active = form.service === s;
                return (
                  <Pressable
                    key={s}
                    onPress={() => update("service", s)}
                    style={({ pressed }) => [
                      styles.chip,
                      {
                        backgroundColor: active
                          ? colors.primary
                          : colors.background,
                        borderColor: active ? colors.primary : colors.border,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: active
                          ? colors.primaryForeground
                          : colors.foreground,
                        fontFamily: FONT.semibold,
                        fontSize: 13,
                      }}
                    >
                      {s}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
            {errors.service && (
              <Text style={[styles.errorText, { color: colors.destructive }]}>
                {errors.service}
              </Text>
            )}
          </View>

          <FormField
            label="Tell us about your project"
            value={form.message}
            onChangeText={(t) => update("message", t)}
            placeholder="What are you trying to do? What's the timeline?"
            error={errors.message}
            multiline
            numberOfLines={5}
          />

          {submitError && (
            <View
              style={[
                styles.errorBanner,
                {
                  borderColor: colors.destructive + "55",
                  backgroundColor: colors.destructive + "14",
                },
              ]}
            >
              <Feather
                name="alert-circle"
                size={16}
                color={colors.destructive}
              />
              <Body
                style={{ flex: 1, color: colors.destructive, fontSize: 13 }}
              >
                {submitError}
              </Body>
            </View>
          )}

          <BrandButton
            label={submitting ? "Sending…" : "Send my inquiry"}
            icon={
              !submitting ? (
                <Feather
                  name="send"
                  size={18}
                  color={colors.primaryForeground}
                />
              ) : undefined
            }
            loading={submitting}
            onPress={onSubmit}
          />

          <Body
            muted
            style={{ textAlign: "center", fontSize: 12, marginTop: 4 }}
          >
            We reply within one business day. No drip sequences, ever.
          </Body>
        </Card>
      )}
    </ScrollComponent>
  );
}

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  multiline?: boolean;
  numberOfLines?: number;
}

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType,
  autoCapitalize,
  multiline,
  numberOfLines,
}: FormFieldProps) {
  const colors = useColors();
  return (
    <View>
      <Text
        style={[
          styles.label,
          { color: colors.foreground, fontFamily: FONT.bold },
        ]}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        multiline={multiline}
        numberOfLines={numberOfLines}
        style={[
          styles.input,
          {
            color: colors.foreground,
            backgroundColor: colors.background,
            borderColor: error ? colors.destructive : colors.border,
            fontFamily: FONT.medium,
            minHeight: multiline ? 110 : 48,
            textAlignVertical: multiline ? "top" : "center",
            paddingTop: multiline ? 12 : 10,
          },
        ]}
      />
      {error && (
        <Text style={[styles.errorText, { color: colors.destructive }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  quickAction: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    letterSpacing: 0.2,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
  },
  errorText: {
    marginTop: 6,
    fontSize: 12,
  },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  successIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
});

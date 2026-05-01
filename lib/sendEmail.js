import emailjs from "@emailjs/browser";

export const sendEmail = (formRef) =>
  emailjs.sendForm(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    formRef,
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  );

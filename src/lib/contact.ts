export const contactLimits = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  subjectMax: 120,
  messageMin: 20,
  messageMax: 2000,
} as const;

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactErrors = Partial<Record<ContactField, string>>;

export const emptyContactForm: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < contactLimits.nameMin) {
    errors.name = `Name must be at least ${contactLimits.nameMin} characters.`;
  } else if (name.length > contactLimits.nameMax) {
    errors.name = `Name must be ${contactLimits.nameMax} characters or fewer.`;
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > contactLimits.emailMax) {
    errors.email = "Email address is too long.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  const subject = values.subject.trim();
  if (subject.length > contactLimits.subjectMax) {
    errors.subject = `Subject must be ${contactLimits.subjectMax} characters or fewer.`;
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = "Please write a message.";
  } else if (message.length < contactLimits.messageMin) {
    errors.message = `Message must be at least ${contactLimits.messageMin} characters.`;
  } else if (message.length > contactLimits.messageMax) {
    errors.message = `Message must be ${contactLimits.messageMax.toLocaleString("en-US")} characters or fewer.`;
  }

  return errors;
}

export function hasContactErrors(errors: ContactErrors): boolean {
  return Object.keys(errors).length > 0;
}

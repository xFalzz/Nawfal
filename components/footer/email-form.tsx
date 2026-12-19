"use client";

import { useState } from "react";

// Components
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

// Icons
import { CheckCheck, LoaderCircle, Mail, X } from "lucide-react";

// Lib
import { sendEmail } from "@/lib/email";
import { PersonIcon } from "@radix-ui/react-icons";

const Email = () => {
  const [loading, setLoading] = useState(false);

  const { toast } = useToast();

  const submitEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    setLoading(true);
    const response = await sendEmail();
    if (response?.status === 200) {
      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I will reply as soon as possible.",
        icon: <CheckCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
      });
      formEl.reset();
      setLoading(false);
    } else {
      toast({
        title: "Failed to send message",
        description: "Please check your connection and try again.",
        icon: <X className="h-5 w-5 text-destructive" />,
      });
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitEmail}
      id="emailForm"
      className="flex w-full flex-col gap-y-3 md:max-w-xs"
    >
      <div className="flex flex-col gap-y-1">
        <label htmlFor="name" className="text-xs font-medium text-foreground">
          Name
        </label>
        <div className="flex w-full items-center gap-x-2">
          <div aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted">
            <PersonIcon className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            required
            id="name"
            name="name"
            autoComplete="name"
            className="anim h-10 border"
            placeholder="Your Name"
          />
        </div>
      </div>
      <div className="flex flex-col gap-y-1">
        <label htmlFor="gmail" className="text-xs font-medium text-foreground">
          Email
        </label>
        <div className="flex w-full items-center gap-x-2">
          <div aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted">
            <Mail className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            required
            type="email"
            id="gmail"
            name="gmail"
            autoComplete="email"
            className="anim h-10 border"
            placeholder="email@example.com"
          />
        </div>
      </div>
      <div className="flex flex-col gap-y-1">
        <label htmlFor="title" className="text-xs font-medium text-foreground">
          Subject
        </label>
        <Input
          required
          id="title"
          name="title"
          className="anim h-10 border"
          placeholder="Project inquiry or role"
        />
      </div>
      <div className="flex flex-col gap-y-1">
        <label htmlFor="message" className="text-xs font-medium text-foreground">
          Message
        </label>
        <Textarea
          required
          id="message"
          name="message"
          className="anim min-h-24 resize-none border"
          placeholder="Write your message here"
        />
      </div>
      <div className="flex pt-1">
        <Button
          className={`anim min-h-[44px] w-full font-medium text-primary-foreground md:ml-auto md:w-1/2 ${
            loading ? "bg-primary/80" : "bg-primary hover:bg-primary/90"
          }`}
          disabled={loading}
          type="submit"
          form="emailForm"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending
            </span>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
};
export default Email;

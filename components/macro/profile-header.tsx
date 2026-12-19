import Image from "next/image";

const ProfileHeader = () => {
  return (
    <div className="pad-x flex items-center gap-x-4 pb-6">
      <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-card">
        <Image
          src="/images/falz.jpg"
          alt="Portrait of Nawfal Irfan Ramadhan"
          fill
          sizes="56px"
          className="object-cover"
          priority
        />
      </div>

      <div className="flex min-w-0 flex-col gap-y-0.5">
        <h2 className="truncate font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
          Nawfal Irfan Ramadhan
        </h2>
        <p className="font-mono text-xs text-muted-foreground">
          @xFalzz // nawfalirfan005@gmail.com
        </p>
      </div>
    </div>
  );
};

export default ProfileHeader;

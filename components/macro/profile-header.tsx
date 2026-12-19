import Image from "next/image";

const ProfileHeader = () => {
  return (
    <div className="pad-x flex items-center gap-x-3 pb-6">
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-border">
        <Image
          src="/images/falz.jpg"
          alt="Portrait of Nawfal Irfan Ramadhan"
          fill
          sizes="80px"
          className="object-cover"
          priority
        />
      </div>

      <div className="flex min-w-0 flex-col gap-y-0.5">
        <h2 className="truncate text-lg font-semibold leading-tight text-foreground">
          Nawfal Irfan Ramadhan
        </h2>
        <p className="text-sm text-muted-foreground">nawfalirfan005@gmail.com</p>
      </div>
    </div>
  );
};

export default ProfileHeader;

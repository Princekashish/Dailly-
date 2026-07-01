"use client";
type Props = {
  title: string;
  subtitle: string;
  onSearch?: (value: string) => void;
  onAdd?: () => void;
  className?:string
};

export default function TopView({
  title,
  subtitle,
  onSearch,
  onAdd,
  className,
}: Props) {
  return (
    <div className="flex justify-between items-center px-4   sticky top-0 z-50">
      
      {/* Left side */}
      <div>
        <h1 className={`${className}`}>{title}</h1>
        <span className="text-sm text-gray-500">{subtitle}</span>
      </div>

      {/* Right side */}
      <div className="flex gap-5 items-center">
        
        <input
          type="text"
          className="outline-none border px-4 py-2 rounded-xl text-sm"
          placeholder="Search anything..."
          onChange={(e) => onSearch?.(e.target.value)}
        />

        <button
          onClick={onAdd}
          className="bg-[#039F48] text-white px-3 py-2 text-sm rounded-xl"
        >
          Add New +
        </button>

      </div>
    </div>
  );
}
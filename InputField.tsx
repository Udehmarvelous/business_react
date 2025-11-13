interface InputFieldProps {
  placeholder: string;
  value: string | number;
  onChange: (val: string) => void;
}

export const InputField: React.FC<InputFieldProps> = ({ placeholder, value, onChange }) => (
  <input
    type="number"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="border p-2 rounded"
  />
);

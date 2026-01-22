interface Props {
    onChange: (date: string) => void;
}

export default function DatePicker({ onChange }: Props) {
    return (
        <div className="form-group">
            <input
                type="date"
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}

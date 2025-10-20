
const tipOptions = [
    {
        id: 'tip-10',
        value: .10,
        label: '10%'
    },
    {
        id: 'tip-20',
        value: .20,
        label: '20%'
    },
    {
        id: 'tip-50',
        value: .50,
        label: '50%'
    },
];

type TipPercentageFormProps = {
    tip: number;
    setTip: React.Dispatch<React.SetStateAction<number>>
}

export default function TipPercentageForm({ tip, setTip, }: TipPercentageFormProps) {

    return (
        <>
            <div className=" space-y-3 mt-4">
                <h3 className="font-black text-2xl">Tip Percentage</h3>
                <form className="flex gap-4">
                    {tipOptions.map(option => (
                        <div key={option.id} className="flex gap-2">
                            <input
                                type="radio" id={option.id} name="tip" value={option.value}
                                onChange={() => setTip(option.value)}
                                checked={tip === option.value}
                                />
                            <label htmlFor={option.id}>{option.label}</label>
                        </div>
                        
                    ))}
                </form>
            </div>
        </>
    );
}
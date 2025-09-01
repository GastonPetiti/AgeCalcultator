

function Form() {
  return (
    <div className="font-sans h-auto w-auto text-lg font-400 flex flex-col gap-2 mb-3">
      <div className="flex items-center justify-between gap-5">
        <div className="flex flex-col ">
          <span className="text-grey-work text-sm tracking-wide">DAY</span>
          <input
            type="text"
            placeholder="DD"
            className="
            w-15
            p-1
            rounded-lg
            font-bold
            border-1
            border-grey-work
            hover:bg-smokey-grey"
          />
        </div>
        <div className="flex flex-col ">
          <span className="text-grey-work text-sm">MONTH</span>
          <input
            type="text"
            placeholder="MM"
            className="w-15
            p-1
            rounded-lg
            font-700
            border-1
            border-grey-work
            hover:bg-smokey-grey"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-grey-work text-sm">YEAR</span>
          <input
            type="text"
            placeholder="YYYY"
            className="w-15
            p-1
            rounded-lg
            font-700
            border-1
            border-grey-work
            hover:bg-smokey-grey
            font-poppins"
          />
        </div>
      </div>
    </div>
  );
}
export default Form;

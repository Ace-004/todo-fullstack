const WelcomeMsg = ({ todoItems }) => {
  return (
    todoItems.length === 0 && (
      <p className="text-center text-slate-500 mt-6">
        Enjoy your day — relax, no todos yet 🎉
      </p>
    )
  );
};

export default WelcomeMsg;

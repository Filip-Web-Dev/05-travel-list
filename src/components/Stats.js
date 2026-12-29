export default function Stats({ items }) {
  if (!items.length)
    // early return ako nema itema ne radi dalje !
    return (
      <p className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </p>
    );

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percantage = Math.round((numPacked / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percantage === 100
          ? "You got evrything! Ready to go ✈"
          : `🧳 You have ${numItems} items on your list,and you already 
       ${numPacked} (
        ${percantage}) %`}
      </em>
    </footer>
  );
}

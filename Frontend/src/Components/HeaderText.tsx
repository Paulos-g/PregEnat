interface Prop {
  text: string;
}
function Heading({ text }: Prop) {
  return (
    <>
      <h1 className="font-serif text-5xl text-blue-300">{text}</h1>
    </>
  );
}
export default Heading;

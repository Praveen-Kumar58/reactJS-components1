import "./App.css";

function Construct(props) {
  return (
    <div className="card">

      <div className="card-header">
        <h3>{props.name}</h3>
      </div>

      <div className="card-body">
        <img src={props.img} alt={props.name} />
      </div>

      <div className="card-footer">
        <a href={props.lnk} target="_blank">Get it now</a>
      </div>

    </div>
  );
}

export default function App() {

  const items = [
    {
      name: "Masala Chai",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVDUWdkX-Bzk0dSHSK6bLINKXk2_2VJBWyUdbFoypzhh49KI7zlS6W9Jk6QiPuV_MQklMX6QmAbNMTpuwwX61ymgSB5nzUl7pdbOjeXOI&s=10",
      lnk: "https://en.wikipedia.org/wiki/Masala_chai"
    },
    {
      name: "Coffee",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      lnk: "https://en.wikipedia.org/wiki/Coffee"
    },
    {
      name: "Green Tea",
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7",
      lnk: "https://en.wikipedia.org/wiki/Green_tea"
    },
    {
      name: "Milk Tea",
      img: "https://images.unsplash.com/photo-1564894809611-1742fc40ed80",
      lnk: "https://en.wikipedia.org/wiki/Milk_tea"
    },
    {
      name: "Espresso",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      lnk: "https://en.wikipedia.org/wiki/Espresso"
    },
    {
      name: "Latte",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
      lnk: "https://en.wikipedia.org/wiki/Latte"
    },
    {
      name: "Cappuccino",
      img: "https://images.unsplash.com/photo-1534687941688-651ccaafbff8",
      lnk: "https://en.wikipedia.org/wiki/Cappuccino"
    },
    {
      name: "Cold Coffee",
      img: "https://images.unsplash.com/photo-1507133750040-4a8f57021571",
      lnk: "https://en.wikipedia.org/wiki/Iced_coffee"
    },
    {
      name: "Black Coffee",
      img: "https://images.unsplash.com/photo-1509785307050-d4066910ec1e",
      lnk: "https://en.wikipedia.org/wiki/Coffee"
    },
    {
      name: "Herbal Tea",
      img: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71",
      lnk: "https://en.wikipedia.org/wiki/Herbal_tea"
    }
  ];

  return (
    <div className="container">
      {items.map((item, index) => (
        <Construct
          key={index}
          name={item.name}
          img={item.img}
          lnk={item.lnk}
        />
      ))}
    </div>
  );
}
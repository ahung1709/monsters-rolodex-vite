import { Monster } from '../../App';

import './card.styles.css';

type CardProps = {
  monster: Monster;
};

const Card = ({ monster }: CardProps) => {
  const { id, name, email } = monster;

  return (
    <div className='card-container'>
      <img src={`https://robohash.org/${id}?set=set2`} />
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
};

export default Card;

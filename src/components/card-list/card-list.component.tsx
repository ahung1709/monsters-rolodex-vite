import { Monster } from '../../App';

import Card from '../card/card.component';

import './card-list.styles.css';

type CardlistProps = {
  monsters: Monster[];
};

const CardList = ({ monsters }: CardlistProps) => {
  return (
    <div className='card-list-container'>
      {monsters.map((monster) => {
        return <Card key={monster.id} monster={monster} />;
      })}
    </div>
  );
};

export default CardList;

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Image from './Image';
import Namep from './Namep';
import Description from './Description';
import Price from './Price';


function Mycard() {
  return (
    <Card className='card' style={{ width: '18rem' }}>
      <Image/>
      <Card.Body>
        <Namep/>
        <Card.Text>
          <Description/>
        </Card.Text>
          <Price/>
        
      </Card.Body>
    </Card>
  );
}

export default Mycard;
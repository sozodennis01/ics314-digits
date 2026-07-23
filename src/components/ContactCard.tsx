'use client';

import { Card } from 'react-bootstrap';
import { Contact } from '@prisma/client';
import Link from 'next/link';

/* Renders a single contact card. See list/page.tsx. */
const ContactCard = ({ id, firstName, lastName, address, image, description }: Contact) => (
  <Card className="h-100">
    <Card.Header>
      <img src={image} alt={`${firstName} ${lastName}`} width={75} />
    </Card.Header>
    <Card.Body>
      <Card.Title>{`${firstName} ${lastName}`}</Card.Title>
      <Card.Subtitle className="mb-2 text-muted">{address}</Card.Subtitle>
      <Card.Text>{description}</Card.Text>
    </Card.Body>
    <Card.Footer>
      <Link href={`/edit/${id}`}>Edit</Link>
    </Card.Footer>
  </Card>
);

export default ContactCard;

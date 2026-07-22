'use client';

import { Card } from 'react-bootstrap';
import { Contact } from '@prisma/client';

/* Renders a single contact card for the admin page. See admin/page.tsx. */
const ContactCardAdmin = ({ firstName, lastName, address, image, description, owner }: Contact) => (
  <Card className="h-100">
    <Card.Header>
      <img src={image} alt={`${firstName} ${lastName}`} width={75} />
    </Card.Header>
    <Card.Body>
      <Card.Title>{`${firstName} ${lastName}`}</Card.Title>
      <Card.Subtitle className="mb-2 text-muted">{address}</Card.Subtitle>
      <blockquote className="blockquote mb-0">
        <Card.Text>{description}</Card.Text>
        <p className="blockquote-footer mb-0">{owner}</p>
      </blockquote>
    </Card.Body>
  </Card>
);

export default ContactCardAdmin;

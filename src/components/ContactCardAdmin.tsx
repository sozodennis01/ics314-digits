'use client';

import { Card, ListGroup } from 'react-bootstrap';
import { Contact, Note } from '@prisma/client';
import NoteItem from '@/components/NoteItem';

/* Renders a single contact card for the admin page. See admin/page.tsx. */
const ContactCardAdmin = ({ contact, notes }: { contact: Contact; notes: Note[] }) => {
  const { firstName, lastName, address, image, description, owner } = contact;
  return (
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
      <ListGroup variant="flush">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} />
        ))}
      </ListGroup>
    </Card>
  );
};

export default ContactCardAdmin;

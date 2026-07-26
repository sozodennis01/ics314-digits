'use client';

import { Card, ListGroup } from 'react-bootstrap';
import { Contact, Note } from '@prisma/client';
import Link from 'next/link';
import NoteItem from '@/components/NoteItem';
import AddNoteForm from '@/components/AddNoteForm';

/* Renders a single contact card. See list/page.tsx. */
const ContactCard = ({ contact, notes }: { contact: Contact; notes: Note[] }) => {
  const { id, firstName, lastName, address, image, description } = contact;
  return (
    <Card className="h-100">
      <Card.Header>
        <img src={image} alt={`${firstName} ${lastName}`} width={75} />
      </Card.Header>
      <Card.Body>
        <Card.Title>{`${firstName} ${lastName}`}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{address}</Card.Subtitle>
        <Card.Text>{description}</Card.Text>
      </Card.Body>
      <ListGroup variant="flush">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} />
        ))}
      </ListGroup>
      <AddNoteForm contactId={id} />
      <Card.Footer>
        <Link href={`/edit/${id}`}>Edit</Link>
      </Card.Footer>
    </Card>
  );
};

export default ContactCard;

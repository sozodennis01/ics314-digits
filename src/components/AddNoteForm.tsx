'use client';

import { useSession } from 'next-auth/react'; // v5 compatible
import { Button, Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import swal from 'sweetalert';
import { redirect } from 'next/navigation';
import { addNote } from '@/lib/dbActions';
import LoadingSpinner from '@/components/LoadingSpinner';
import { AddNoteSchema } from '@/lib/validationSchemas';

const onSubmit = async (data: { note: string; contactId: number; owner: string }) => {
  // console.log(`onSubmit data: ${JSON.stringify(data, null, 2)}`);
  await addNote(data);
  swal('Success', 'Your note has been added', 'success', {
    timer: 2000,
  });
};

const AddNoteForm = ({ contactId }: { contactId: number }) => {
  const { data: session, status } = useSession();
  const currentUser = session?.user?.email || '';
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(AddNoteSchema),
  });
  if (status === 'loading') {
    return <LoadingSpinner />;
  }
  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="p-3">
      <Form.Group>
        <textarea
          {...register('note')}
          placeholder="Add a note..."
          className={`form-control ${errors.note ? 'is-invalid' : ''}`}
        />
        <div className="invalid-feedback">{errors.note?.message}</div>
      </Form.Group>
      <input type="hidden" {...register('contactId')} value={contactId} />
      <input type="hidden" {...register('owner')} value={currentUser} />
      <Form.Group className="form-group">
        <Button type="submit" variant="primary" size="sm" className="mt-2 me-2">
          Add Note
        </Button>
        <Button type="button" onClick={() => reset()} variant="warning" size="sm" className="mt-2">
          Reset
        </Button>
      </Form.Group>
    </Form>
  );
};

export default AddNoteForm;

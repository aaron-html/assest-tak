import { useDispatch, useSelector } from 'react-redux';
import { onAddNewEvent, onDeleteEvent, onLoadEvents, onSetActiveEvent, onUpdateEvent } from '../store';
import { takApi } from '../api';
import { convertEventsDate } from '../helpers';
import Swal from 'sweetalert2';

export const useCalendarStore = () => {

    const dispatch = useDispatch();

    const { events, activeEvent, isLoadingEvents } = useSelector( state => state.calendar );
    const { user } = useSelector( state => state.auth );

    const setActiveEvent = ( calendarEvent ) => {
        dispatch( onSetActiveEvent( calendarEvent ) );
    }

    const startSavingEvent = async( calendarEvent ) => {
        try {
            if ( calendarEvent.id ) {
                await takApi.put( `/events/${ calendarEvent.id }`, calendarEvent );
                return dispatch( onUpdateEvent( { ...calendarEvent, user } ) );
            }
            const { data } = await takApi.post( '/events', calendarEvent );
            dispatch( onAddNewEvent({ ...calendarEvent, id: data.evento.id, user }) );
            Swal.fire( 'Exito', data.msg, 'success' );
        } catch (error) {
            console.log( error );
            Swal.fire( 'Error al guardar evento', error.response.data.msg, 'error' );
        }
    }

    const startDelitingEvent = async() => {
        try {
            const { data } = await takApi.delete( `/events/${ activeEvent.id }` );
            dispatch( onDeleteEvent() );
            Swal.fire( 'Exito', 'Evento eliminado exitosamente', 'success' );
        } catch (error) {
            console.log( error );
            Swal.fire( 'Error al eliminar evento', error.response.data.msg, 'error' );
        }
    }

    const startLoadingEvents = async() => {
        try {            
            const { data } = await takApi.get('/events');
            const events = convertEventsDate( data.eventos );
            dispatch( onLoadEvents( events ) );
        } catch (error) {
          console.log('Error cargando eventos');
          console.log(error)
        }
    }

    return {
        // Propiedades
        events,
        activeEvent,
        hasEventSelected: !!activeEvent,
        // Métodos
        setActiveEvent,
        startDelitingEvent,
        startLoadingEvents,
        startSavingEvent
    }
}
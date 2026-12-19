import React, { useState, useRef } from "react";
import "../estilos/temporizador.css"

const formatear = new Intl.DurationFormat("es-DO", {
        style: "digital",
        secondsDisplay: "always"
    })

const formateador = (numero)=> {
    return formatear.format(numero)
} 

function Pomodoro (){
    const [segundos, setSegundos] = useState(0)
    const [minutos, setMinutos] = useState(0)
    const [activo, setActivo] = useState(false)
    const [activoParar, setActivoParar] = useState(false)
    const [activoReiniciar, setActivoReiniciar] = useState(false)

    const intervaloId = useRef(null)
    const minutosDeRef = useRef(0)
    const segundosRef = useRef(0)
    const audio = useRef(new Audio("/sonido.mp3"))
    //manejando el tiempo para empezar
    //null significa que no hay nada literalmente contenido en ese valor, es como decir, la caja esta vacia
    //por ejemplo setInterval guarda un ID cuando usas clearInterval(intervalo.current) es porque ya intervalo tiene
    //un valor asignado como el id que le paso el setInterval ya sea 37, 98, 2, 56 etc

    //Gracias a Dios por la sabiduria que me dio para hacer esto 
    const manejoDeTiempo = () => {
        if (intervaloId.current !== null){
            clearInterval(intervaloId.current)
            intervaloId.current = null
        }
        intervaloId.current = setInterval(()=> {
            //verificacion de segundos
            if (segundosRef.current > 0 && minutosDeRef.current > 0){
                segundosRef.current -= 1
                setSegundos((prevSegundos)=> prevSegundos - 1)
            } else if (segundosRef.current === 0 && minutosDeRef.current > 0){
                segundosRef.current = 59 
                minutosDeRef.current -= 1
                setSegundos(59)
                setMinutos((prevMinutos)=> prevMinutos - 1)
            } else if (segundosRef.current > 0 && minutosDeRef.current === 0){
                segundosRef.current -= 1
                setSegundos((prevSegundos)=> prevSegundos - 1)

            } else if (segundosRef.current === 0 && minutosDeRef.current === 0) {
                clearInterval(intervaloId.current);
                intervaloId.current = null;
                setActivo(false);
                setSegundos(0)
                setMinutos(0)

                audio.current.currentTime = 0
                audio.current.play()
                }
            },1000)
            

        if (!activo) {
            setActivo(true)
            setActivoParar(false)
            setActivoReiniciar(false)
        };
    }

    //Parar el contador 
    const pararTiempo = () => {
       if (intervaloId.current !== null) {
        clearInterval(intervaloId.current)
        intervaloId.current = null
       }

       audio.current.pause()
       audio.current.currentTime = 0

       if (activo) {
        setActivo(false)
        setActivoParar(true)
       } 
    }

    const resetear = ()=> {
        setMinutos(0);
        setSegundos(0);
        segundosRef.current = 0
        minutosDeRef.current = 0
    }

    //para reiniciar el tiempo a su valor base
    const reiniciar = ()=> {
        pararTiempo();
        resetear();

        if (activo){
            setActivo(false)
            setActivoParar(false)
            setActivoReiniciar(true)
        } else if (activoParar) {
            setActivoParar(false)
            setActivoReiniciar(true)
        } else if (activoReiniciar){
            setActivo(false)
            setActivoParar(false)
        }
    }
  
    const pomodoro = ()=> {
        segundosRef.current = 0
        minutosDeRef.current = 25
        setSegundos(0)
        setMinutos(25)
    }

    const elite = ()=> {
        segundosRef.current = 0
        minutosDeRef.current = 52
        setSegundos(0)
        setMinutos(52)
    }

    const hard = ()=> {
        segundosRef.current = 0 
        minutosDeRef.current = 90
        setSegundos(0)
        setMinutos(90)
    }

    const horasTotal = Math.floor(minutos / 60);
    const minutosRestantes = Math.floor(minutos % 60)

    const numerosFormateados = {
        hours: horasTotal || 0,
        minutes: minutosRestantes || 0,
        seconds: segundos || 0
    }

    return (
        <div className="contenedor">
            <div className="caja-de-tiempo">
                <div className="reloj-pomodoro"> {formateador(numerosFormateados)} </div>
            </div>
            <div className="caja-de-botones">
                <button onClick={manejoDeTiempo} className={activo ? "boton-activo" : "botones-estilos"}>Start</button>
                <button onClick={pararTiempo} className={activoParar ? "boton-activo" : "botones-estilos"}>Stop</button>
                <button onClick={reiniciar} className={activoReiniciar ? "boton-activo" : "botones-estilos"}>Reset</button>
            </div>

            <div className="opciones-caja">
                <div onClick={pomodoro} className="opciones-de-tiempo">Pomodoro</div>
                <div onClick={elite} className="opciones-de-tiempo">Elite</div>
                <div onClick={hard}  className="opciones-de-tiempo">Hard</div>
            </div>
        </div>
    )
}

export default Pomodoro;
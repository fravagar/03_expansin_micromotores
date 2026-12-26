let cuenta = 0
basic.forever(function () {
    cuenta = cuenta + 1
    basic.showNumber(cuenta)
    motor.MotorRun(motor.Motors.M1, motor.Dir.CW, 255)
    motor.MotorRun(motor.Motors.M4, motor.Dir.CW, 255)
    basic.pause(2000)
    motor.motorStop(motor.Motors.M1)
    motor.motorStop(motor.Motors.M4)
    basic.pause(2000)
})

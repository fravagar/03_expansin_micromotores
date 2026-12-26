basic.forever(function () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.CW, 255)
    basic.pause(2000)
    motor.MotorRun(motor.Motors.M1, motor.Dir.CW, 0)
    basic.pause(2000)
})

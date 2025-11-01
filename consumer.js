const amqp = require("amqplib");

const connect = async (ex) => {
  try {
    const connection = await amqp.connect("amqp://localhost:5672");
    const channel = await connection.createChannel();
    const result = await channel.assertQueue("jobs");
    channel.consume("jobs", message => {

      const input = JSON.parse(message.content.toString());
      console.log(`Received Job With Input ${input.number}`);

      if (input.number == 7) {
        channel.ack(message);
      }
    })

    console.log("Waiting for messages.");


  } catch (e) {
    console.log(e);
  }
}

connect(); 
export const name = 'ready';
export const once = true;

export async function execute(client) {
  console.log(`Online als ${client.user.tag}`);
}

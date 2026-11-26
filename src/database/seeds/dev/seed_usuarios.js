
export async function seed (knex) {
  // Deletes ALL existing entries
  await knex('table_name').del()
  await knex('table_name').insert([
    {
      id: 1,
      Nome: 'Administrador do sistema',
      Login:'admin',
      senha: 'admin123',
      email: 'admin@gmail.com',

    }
  ]);
};

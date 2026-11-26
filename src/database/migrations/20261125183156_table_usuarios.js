/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
    return knex.schema.createTable('usuarios', function (table) {
        table.increments();
        table.string('nome',50);
        table.string('login',20);
        table.string('senha',100);
        table.string('email',50);
        table.timestamps();
    });

};


/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
    return knex.schema.dropTable('usuarios');
  
};

module.exports = function(grunt) {

    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        uglify: {
            options: {
                beautify: false,
                sourceMap: true
            },
            dist: {
                src: '<%= concat.build.dest %>',
                dest: 'dist/js/microclient.js',
                sourceMapIn: '<%= concat.build.dest %>.map'
            }
        },

        concat: {
            options: {
                sourceMap: true,
                process: true,
                stripBanners: {
                    line: true,
                    block: true
                }
            },

            build: {
                banner: '!function(T,U,R,B,O) {',
                footer: "}(this, document, '$T');",
                src: [
                    'src/lang/object.js',
                    'src/lang/function.js',
                    'src/lang/string.js',
                    'src/lang/array.js',
                    'src/lang/element.js',
                    'src/lang/document.js',

                    'src/util/cookies.js',
                    'src/util/templates.js',
                    'src/util/formats.js',
                    'src/util/ui.js',

                    'src/export.js'
                ],
                dest: '.tmp/build.js'
            }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    const Tasks = {
        default: ['concat:build', 'uglify']
    };

    Object.keys(Tasks).map( k => grunt.registerTask(k, Tasks[k]) );

};